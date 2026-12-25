<script lang="ts">
import api from '../utilities/api'
interface petition {
  id: number
  hideName: boolean
  description: string
  title: string
  createdAt: string
  updatedAt: string
  publishedAt: string
  image: { url: string }
  governorate: {
    id: string
    arName: string
    enName: string
    isCountry: boolean
    createdAt: string
    updatedAt: string
    publishedAt: string
  }
  category: {
    id: number
    arName: string
    enName: string
    createdAt: string
    updatedAt: string
    publishedAt: string
  }
  creator: string
  signers: number
  petition_stat: {
    data: {
      id: number
      attributes: {
        views: string
        shares: string
      }
    }
  }
  content_reports: string
  createdBy: string
  updatedBy: string
}

interface Res {
  data: [Data]
}
interface Data {
  id: string
}

const RETRY_MESSAGE = 'تعذر تسجيل مشاركتك، الرجاء المحاولة مرة اخرى لاحقا'

export default {
  data() {
    return {
      petitionData: null as petition | null,
      loading: false,
      phone: '',
      error: '',
      clicked: false,
      signing: false,
      done: false,
      participated: 'false'
    }
  },
  computed: {
    international() {
      return '+964' + this.phone.slice(1)
    },
    isValidPhoneNumber() {
      // Use a regular expression to validate the phone number
      const phoneNumberPattern = /^07\d{9}$/
      return phoneNumberPattern.test(this.phone)
    }
  },
  mounted() {
    // Fetch data when the component is mounted
    this.fetchPetitionData()
    try {
      this.participated = localStorage.getItem(`${this.$route.params.id}`) as string
    } catch (error) {
      console.log(error)
    }
  },
  methods: {
    async handleClick() {
      this.clicked = true
      this.error = ''
      if (!this.isValidPhoneNumber) return
      this.signing = true
      const existUser = (await api.get(`users?filters[username][$eq]=${this.phone}`)) as Res
      try {
        if (existUser.data.length > 0) {
          const newPetition = await api.put(`petitions/${this.$route.params.id}`, {
            data: {
              signers: {
                connect: [existUser.data[0].id]
              }
            }
          })
          if (newPetition.ok) {
            this.done = true
            localStorage.setItem(`${this.$route.params.id}`, `${this.$route.params.id}`)
            this.fetchPetitionData()
          } else {
            this.error = RETRY_MESSAGE
          }
        } else {
          const res = await api.post(`create-personal-user`, {
            name: this.phone,
            phoneNumber: this.phone
          })
          const data = res.data as { owner: { id: string } }
          if (!data.owner.id) return
          const newPetition = await api.put(`petitions/${this.$route.params.id}`, {
            data: {
              signers: {
                connect: [data.owner.id]
              }
            }
          })
          const stats_id = this.petitionData?.petition_stat
          api.put(`petition-stats/${stats_id}`, {
            data: {
              viewers: {
                connect: [data.owner.id]
              }
            }
          })

          if (newPetition.ok) {
            console.log('done')
            this.done = true
            localStorage.setItem(`${this.$route.params.id}`, `${this.$route.params.id}`)
            this.fetchPetitionData()
          } else {
            this.error = RETRY_MESSAGE
          }
        }
      } catch (error) {
        console.log(error)
        this.error = RETRY_MESSAGE
      } finally {
        this.signing = false
      }
    },
    async fetchPetitionData() {
      this.loading = true
      await api
        .get(`petitions/${this.$route.params.id}?populate=*`)
        .then((res) => {
          this.loading = false
          if (res.status === 200) {
            this.petitionData = res.data as petition
          } else {
            throw new Error('Failed to fetch data')
          }
        })
        .catch((error) => console.error(error))
    }
  }
}
</script>

<template>
  <div class="petition">
    <div v-if="petitionData && !loading">
      <p class="number">حملة رقم : {{ petitionData.id }}</p>
      <h1>{{ petitionData.title }}</h1>
      <img v-if="petitionData.image?.url" :src="petitionData.image.url" alt="" />
      <p class="description">{{ petitionData.description }}</p>
      <dl>
        <div>
          <dt>المشاركون</dt>
          <dd>{{ petitionData.signers }}</dd>
        </div>
        <div>
          <dt>المنطقة</dt>
          <dd>{{ petitionData.governorate.arName }}</dd>
        </div>
        <div>
          <dt>الفئة</dt>
          <dd>{{ petitionData.category.arName }}</dd>
        </div>
        <div>
          <dt>تاريخ النشر</dt>
          <dd>
            {{
              petitionData.createdAt ? new Date(petitionData.publishedAt).toLocaleDateString() : ''
            }}
          </dd>
        </div>
      </dl>
      <div class="sign" aria-live="polite">
        <div v-if="done || participated === $route.params.id">
          <p>تم المشاركة في الحملة بنجاح</p>
          <p>شكرا لك</p>
        </div>
        <form v-else novalidate @submit.prevent="handleClick">
          <label for="phone">رقم الموبايل</label>
          <input
            id="phone"
            v-model="phone"
            type="tel"
            inputmode="numeric"
            autocomplete="tel-national"
            maxlength="11"
            dir="ltr"
            placeholder="07XXXXXXXXX"
            aria-describedby="phone-help phone-error"
            :aria-invalid="clicked && !isValidPhoneNumber"
            :disabled="signing"
          />
          <p id="phone-help" class="help">
            نرجوا ادخال رقم موبايلك للتأكد من انك لست روبوت. رقم الموبايل سيبقى سريا ولا يمكن لاحد
            الاطلاع عليه
          </p>
          <p v-if="error || (clicked && !isValidPhoneNumber)" id="phone-error" class="error">
            {{ error || 'الرجاء ادخال رقم موبايل صحيح يبدأ ب07 ويتكون من 11 رقم' }}
          </p>
          <button type="submit" class="button" :disabled="signing">
            {{ signing ? 'الرجاء الانتظار ...' : 'المشاركة في الحملة' }}
          </button>
        </form>
      </div>
    </div>
    <h1 v-if="!petitionData && !loading">لا يمكن ايجاد الحملة</h1>
    <p v-if="!petitionData && loading">جاري التحميل</p>
  </div>
</template>

<style scoped>
.petition {
  max-width: 40rem;
  margin-inline: auto;
}

.number {
  margin: 0 0 0.5rem;
  color: var(--ink-soft);
}

h1 {
  margin: 0 0 1.5rem;
  color: var(--green);
}

img {
  width: 100%;
  max-height: 26rem;
  margin-bottom: 1.5rem;
  border-radius: var(--radius);
  object-fit: cover;
}

.description {
  overflow-wrap: anywhere;
}

dl {
  margin: 2rem 0;
}

dl > div {
  display: grid;
  grid-template-columns: 9rem 1fr;
  padding-block: 0.75rem;
  border-top: 1px solid var(--line);
}

dt {
  color: var(--ink-soft);
  font-weight: 400;
}

dd {
  margin: 0;
}

.sign {
  padding: clamp(1.25rem, 5vw, 2rem);
  border-radius: var(--radius);
  background: var(--green-tint);
}

.sign p:last-child {
  margin-bottom: 0;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-family: bld, sans-serif;
}

input {
  width: 100%;
  min-height: 3rem;
  padding-inline: 1rem;
  border: 1px solid var(--field-line);
  border-radius: 8px;
  color: var(--ink);
  background: var(--white);
}

input::placeholder {
  color: var(--placeholder);
}

input[aria-invalid='true'] {
  border-color: var(--error);
}

.help {
  margin: 0.75rem 0 1.25rem;
  color: var(--ink-soft);
  font-size: var(--text-sm);
}

.error {
  color: var(--error);
}

/* Enlarged text: the label column would leave no room for the value. */
@container (max-width: 18rem) {
  dl > div {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
